<?php
class Database {
    private $host = "127.0.0.1";
    private $db_name = "smart_noted";
    private $username = "root";
    private $password = "";
    public $conn;

    public function getConnection() {
        $this->conn = null;
        try {
            // Gunakan mysqli dengan mode error reporting off agar tidak mengganggu output JSON
            mysqli_report(MYSQLI_REPORT_OFF);
            $this->conn = new mysqli($this->host, $this->username, $this->password, $this->db_name);
            
            if ($this->conn->connect_error) {
                return null;
            }
        } catch (Exception $e) {
            return null;
        }
        return $this->conn;
    }
}
?>