<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
function respond(int $code, array $data): never { http_response_code($code); echo json_encode($data); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Allow: POST'); respond(405,['error'=>'POST required.']); }
if (!str_starts_with(strtolower($_SERVER['CONTENT_TYPE'] ?? ''),'application/json')) respond(415,['error'=>'JSON required.']);
$raw=file_get_contents('php://input',false,null,0,20001);
if (strlen($raw)>20000) respond(413,['error'=>'Request too large.']);
$data=json_decode($raw,true);
if (!is_array($data)) respond(400,['error'=>'Invalid request.']);
foreach (['name','email','company','service','message','website'] as $key) { if (isset($data[$key]) && !is_string($data[$key])) respond(400,['error'=>'Invalid field.']); $$key=trim($data[$key]??''); }
if ($website!=='') respond(400,['error'=>'Invalid submission.']);
if ($name==='' || strlen($name)>120 || !filter_var($email,FILTER_VALIDATE_EMAIL) || strlen($email)>254 || strlen($company)>120 || $message==='' || strlen($message)>4000 || !in_array($service,['Cybersecurity','AI & Automation','Software Development','Cloud & Infrastructure','IT Consulting'],true)) respond(422,['error'=>'Please check your details and try again.']);
try {
 $dir=getenv('NOVALLES_DATA_DIR');
 if (!$dir || !is_dir($dir) || !is_writable($dir)) throw new RuntimeException('Private data directory not configured');
 $real=realpath($dir); $root=realpath($_SERVER['DOCUMENT_ROOT']);
 if (!$real || !$root || str_starts_with(strtolower($real.DIRECTORY_SEPARATOR),strtolower($root.DIRECTORY_SEPARATOR))) throw new RuntimeException('Data directory must be outside web root');
 $db=new PDO('sqlite:'.$real.DIRECTORY_SEPARATOR.'enquiries.sqlite',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);
 $db->exec('PRAGMA busy_timeout=5000');
 $db->exec('CREATE TABLE IF NOT EXISTS enquiries (id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, company TEXT NOT NULL, service TEXT NOT NULL, message TEXT NOT NULL, created_at TEXT NOT NULL)');
 $stmt=$db->prepare('INSERT INTO enquiries(name,email,company,service,message,created_at) VALUES(?,?,?,?,?,?)');
 $stmt->execute([$name,$email,$company,$service,$message,gmdate('c')]);
 respond(201,['ok'=>true]);
} catch(Throwable $e) { error_log('Novalles contact: '.$e->getMessage()); respond(503,['error'=>'Contact service unavailable. Please try again later.']); }
