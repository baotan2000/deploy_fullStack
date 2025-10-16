namespace BE.Models
{
    public class User
    {
        public int Id { get; set; }
        public string? Ho { get; set; }
        public string? Ten { get; set; }
        public string? Email { get; set; }
        public int Tuoi { get; set; }
        public string? GioiTinh { get; set; } // "Nam" hoặc "Nữ"
        public bool DaKetHon { get; set; }
        public string? DiaChi { get; set; }
        public string? QueQuan { get; set; }
    }
}
