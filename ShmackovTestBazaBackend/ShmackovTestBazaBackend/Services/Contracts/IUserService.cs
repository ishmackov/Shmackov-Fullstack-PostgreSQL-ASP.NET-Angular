using ShmackovTestBazaBackend.Models;

namespace ShmackovTestBazaBackend.Services.Contracts
{
    public interface IUserService
    {
        Task<IEnumerable<UserList>> GetAllUsersAsync();
        // Здесь можно добавить другие методы (GetById, Create, Update, Delete)
    }
}