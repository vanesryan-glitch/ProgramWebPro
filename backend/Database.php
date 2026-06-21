<?php
class Database {
    private $host     = "127.0.0.1";
    private $db_name  = "sistem18_smartnoted";
    private $username = "sistem18";
    private $password = 'g%Dk[dun;Pw*V$?p';
    public $conn;

    public function getConnection() {
        $this->conn = null;
        try {
            mysqli_report(MYSQLI_REPORT_STRICT | MYSQLI_REPORT_ERROR);
            $this->conn = new mysqli($this->host, $this->username, $this->password, $this->db_name);
            $this->conn->set_charset("latin1");
        } catch (Exception $e) {
            $this->conn = null;
        }
        return $this->conn;
    }
}
?>