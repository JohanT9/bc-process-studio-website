<?php
// Tar emot anmälan till partnerprogrammet på partner.html och skickar den som mejl till TO.
// Körs av PHP hos webbhotellet (Inleed), som contact.php. Svarar med JSON: {"ok":true} eller {"ok":false,"error":"..."}.
// Inget mejl går till den som anmäler sig, så formuläret kan inte användas för att skicka mejl till andra.
const TO = "info@bc-process-studio.com";
const FROM = "webbplats@bc-process-studio.com";

header("Content-Type: application/json; charset=utf-8");
header("Cache-Control: no-store");

function answer(int $status, array $body): void {
  http_response_code($status);
  echo json_encode($body);
  exit;
}

if (($_SERVER["REQUEST_METHOD"] ?? "") !== "POST") answer(405, ["ok" => false, "error" => "method"]);

// Fältet "website" är dolt för människor. Fylls det i är det en robot: låtsas att allt gick bra.
if (trim($_POST["website"] ?? "") !== "") answer(200, ["ok" => true]);
// Ett formulär som skickas inom tre sekunder efter att sidan öppnades är också en robot.
$elapsed = (int)($_POST["elapsed"] ?? 0);
if ($elapsed < 3000) answer(200, ["ok" => true]);

$clean = fn(string $key, int $max) => mb_substr(trim(str_replace(["\r", "\0"], "", (string)($_POST[$key] ?? ""))), 0, $max);
$oneLine = fn(string $s) => preg_replace('/[\r\n]+/', " ", $s);
$company = $oneLine($clean("company", 160));
$orgnr = $oneLine($clean("orgnr", 40));
$country = $oneLine($clean("country", 80));
$name = $oneLine($clean("name", 120));
$email = $clean("email", 200);
$phone = $oneLine($clean("phone", 40));
$consultants = $clean("consultants", 6);
$message = $clean("message", 5000);
$terms = $clean("terms", 3) === "yes";
$lang = $clean("lang", 2) === "en" ? "en" : "sv";

if ($company === "" || $orgnr === "" || $country === "" || $name === "" || !$terms ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) || ($consultants !== "" && !ctype_digit($consultants))) {
  answer(400, ["ok" => false, "error" => "invalid"]);
}
$domain = strtolower(substr(strrchr($email, "@"), 1));

$subject = "Partneranmälan: " . $company;
$body = "Ny anmälan till partnerprogrammet\n\n"
  . "Företag: " . $company . "\n"
  . "Organisationsnummer: " . $orgnr . "\n"
  . "Land: " . $country . "\n"
  . "Kontaktperson: " . $name . "\n"
  . "E-post: " . $email . "\n"
  . "E-postdomän: " . $domain . "\n"
  . "Telefon: " . ($phone === "" ? "–" : $phone) . "\n"
  . "Antal BC-konsulter: " . ($consultants === "" ? "–" : $consultants) . "\n"
  . "Godkänt villkoren i korthet: ja\n"
  . "Språk på sidan: " . $lang . "\n\n"
  . ($message === "" ? "" : "Meddelande:\n" . $message . "\n\n")
  . "Nästa steg: när någon från " . $domain . " loggar in med konsultlicens i tillägget väntar konsultlicensen på aktivering\n"
  . "i licensadministrationen. Aktivera den och kryssa i Partner i partnerprogrammet.\n";
$headers = [
  "From" => "BC Process Studio <" . FROM . ">",
  "Reply-To" => $email,
  "Content-Type" => "text/plain; charset=utf-8",
  "Content-Transfer-Encoding" => "8bit",
  "MIME-Version" => "1.0",
];

$sent = mail(TO, "=?UTF-8?B?" . base64_encode($subject) . "?=", $body, $headers, "-f" . FROM);
answer($sent ? 200 : 500, $sent ? ["ok" => true] : ["ok" => false, "error" => "send"]);
