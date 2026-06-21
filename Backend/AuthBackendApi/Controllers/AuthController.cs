using Microsoft.AspNetCore.Mvc;

namespace AuthBackendApi.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class AuthController : ControllerBase
    {
        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest request)
        {
            if (request.Username == "admin" && request.Password == "admin123")
            {
                return Ok(new { success = true, username = request.Username, message = "Sesión iniciada correctamente" });
            }
            return Unauthorized(new { success = false, message = "Credenciales inválidas" });
        }
    }

    public class LoginRequest
    {
        public string Username { get; set; } = "";
        public string Password { get; set; } = "";
    }
}