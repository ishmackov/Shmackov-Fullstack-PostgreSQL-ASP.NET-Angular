using Microsoft.EntityFrameworkCore;
using ShmackovTestBazaBackend.Data;
using ShmackovTestBazaBackend.Models;
using ShmackovTestBazaBackend.Services.Contracts;

namespace ShmackovTestBazaBackend.Services.Implementations
{
    public class UserService : IUserService
    {
        private readonly AppDbContext _context;

        public UserService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<UserList>> GetAllUsersAsync()
        {
            // Возвращаем все записи из таблицы test2 (модель UserList)
            return await _context.UserLists.ToListAsync();
        }
    }
}