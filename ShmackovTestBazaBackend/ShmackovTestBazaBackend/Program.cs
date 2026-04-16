using Microsoft.EntityFrameworkCore;
using ShmackovTestBazaBackend.Data;
using ShmackovTestBazaBackend.Services.Contracts;
using ShmackovTestBazaBackend.Services.Implementations;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

// Регистрируем CORS политику, чтобы Angular с http://localhost:4200 мог достучаться до API
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:4200") // URL Angular приложения
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

builder.Services.AddControllers();

// Регистрация DbContext с PostgreSQL
// Строка подключения задана здесь явно, как в условии задачи
var connectionString = "Host=localhost;Port=5432;Database=dbd;Username=postgres;Password=admin";
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(connectionString));

// Регистрация сервиса (Dependency Injection)
builder.Services.AddScoped<IUserService, UserService>();

// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// Применяем CORS ДО Authorization и MapControllers
app.UseCors("AllowAngularApp");

app.UseAuthorization();

app.MapControllers();

app.Run();