<?php
// Tar emot kontaktformuläret på kontakt.html och frågeformuläret på vanliga-fragor.html, och skickar det som mejl till TO.
// Körs av PHP hos webbhotellet (Inleed). Svarar med JSON: {"ok":true} eller {"ok":false,"error":"..."}.
const TO = "info@bc-process-studio.com";
const FROM = "webbplats@bc-process-studio.com";
const TOPICS = ["demo" => "Demo", "question" => "Fråga", "license" => "Licens", "faq" => "Fråga från FAQ"];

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
// "elapsed" räknas i webbläsaren (millisekunder), så klockorna behöver inte stämma.
$elapsed = (int)($_POST["elapsed"] ?? 0);
if ($elapsed < 3000) answer(200, ["ok" => true]);

$clean = fn(string $key, int $max) => mb_substr(trim(str_replace(["\r", "\0"], "", (string)($_POST[$key] ?? ""))), 0, $max);
$name = $clean("name", 120);
$email = $clean("email", 200);
$company = $clean("company", 160);
$topic = $clean("topic", 20);
$message = $clean("message", 5000);
$lang = $clean("lang", 2) === "en" ? "en" : "sv";

if ($name === "" || $message === "" || !filter_var($email, FILTER_VALIDATE_EMAIL) || !isset(TOPICS[$topic])) {
  answer(400, ["ok" => false, "error" => "invalid"]);
}
// Inga radbrytningar i det som hamnar i rubrikerna.
$oneLine = fn(string $s) => preg_replace('/[\r\n]+/', " ", $s);

$subject = "Kontakt från webbplatsen: " . TOPICS[$topic] . " – " . $oneLine($name);
$body = "Ärende: " . TOPICS[$topic] . "\n"
  . "Namn: " . $oneLine($name) . "\n"
  . "E-post: " . $email . "\n"
  . "Företag: " . ($company === "" ? "–" : $oneLine($company)) . "\n"
  . "Språk på sidan: " . $lang . "\n\n"
  . $message . "\n";
$headers = [
  "From" => "BC Process Studio <" . FROM . ">",
  "Reply-To" => $email,
  "Content-Type" => "text/plain; charset=utf-8",
  "Content-Transfer-Encoding" => "8bit",
  "MIME-Version" => "1.0",
];

$sent = mail(TO, "=?UTF-8?B?" . base64_encode($subject) . "?=", $body, $headers, "-f" . FROM);
answer($sent ? 200 : 500, $sent ? ["ok" => true] : ["ok" => false, "error" => "send"]);
