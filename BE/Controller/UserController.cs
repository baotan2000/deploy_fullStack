using Microsoft.AspNetCore.Mvc;
using MySql.Data.MySqlClient;
using BE.Models;

namespace BE.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UserController : ControllerBase
    {
        private readonly string connectionString = "Server=localhost;Database=projectfullstack;User ID=root;Password=123456;";

        [HttpGet]
        public IActionResult GetAllUsers()
        {
            var users = new List<User>();
            using (var conn = new MySqlConnection(connectionString))
            {
                conn.Open();
                var cmd = new MySqlCommand("SELECT * FROM users", conn);
                var reader = cmd.ExecuteReader();
                while (reader.Read())
                {
                    users.Add(new User
                    {
                        Id = reader.GetInt32("id"),
                        Ho = reader.GetString("ho"),
                        Ten = reader.GetString("ten"),
                        Email = reader.GetString("email"),
                        Tuoi = reader.GetInt32("tuoi"),
                        GioiTinh = reader.GetString("gioitinh"),
                        DaKetHon = reader.GetBoolean("dakethon"),
                        DiaChi = reader.GetString("diachi"),
                        QueQuan = reader.GetString("quequan")
                    });
                }
            }
            return Ok(users);
        }

        [HttpPost]
        public IActionResult AddUser([FromBody] User user)
        {
            using (var conn = new MySqlConnection(connectionString))
            {
                conn.Open();
                var cmd = new MySqlCommand(@"
                    INSERT INTO users (ho, ten, email, tuoi, gioitinh, dakethon, diachi, quequan)
                    VALUES (@ho, @ten, @em, @tuoi, @gioi, @dakethon, @diachi, @quequan);
                ", conn);

                cmd.Parameters.AddWithValue("@ho", user.Ho);
                cmd.Parameters.AddWithValue("@ten", user.Ten);
                cmd.Parameters.AddWithValue("@em", user.Email);
                cmd.Parameters.AddWithValue("@tuoi", user.Tuoi);
                cmd.Parameters.AddWithValue("@gioi", user.GioiTinh);
                cmd.Parameters.AddWithValue("@dakethon", user.DaKetHon);
                cmd.Parameters.AddWithValue("@diachi", user.DiaChi);
                cmd.Parameters.AddWithValue("@quequan", user.QueQuan);

                cmd.ExecuteNonQuery();
            }

            return Ok(new { message = "✅ Thêm người dùng thành công!" });
        }
    }
}
