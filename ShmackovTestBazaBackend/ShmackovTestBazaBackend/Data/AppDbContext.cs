using Microsoft.EntityFrameworkCore;
using ShmackovTestBazaBackend.Models;

namespace ShmackovTestBazaBackend.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<UserList> UserLists { get; set; }
    }
}