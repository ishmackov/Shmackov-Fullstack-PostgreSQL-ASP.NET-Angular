using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ShmackovTestBazaBackend.Models
{
    // Имя таблицы в БД: test2
    [Table("test2")]
    public class UserList
    {
        // Id генерируется базой данных (IDENTITY)
        [Key]
        [Column("Id")]
        public int Id { get; set; }

        [Column("Name")]
        public string Name { get; set; } = string.Empty;

        [Column("PhoneNumber")]
        public string PhoneNumber { get; set; } = string.Empty;

        [Column("DateOfBirth")]
        public DateTime DateOfBirth { get; set; }

        [Column("Points")]
        public int Points { get; set; }
    }
}