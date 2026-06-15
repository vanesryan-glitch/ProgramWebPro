<?php
class Database {
    private $host = "sql206.infinityfree.com"; 
    private $db_name = "if0_42177413_smartnoted"; 
    private $username = "if0_42177413"; 
    private $password = "vLagzcsFeNicHtq"; 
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