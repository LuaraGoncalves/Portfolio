using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Portfolio.Application.Projects;
using Portfolio.Infrastructure.Persistence;

namespace Portfolio.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddPortfolioInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        var configured = configuration.GetConnectionString("Portfolio")
            ?? configuration["DATABASE_URL"]
            ?? throw new InvalidOperationException("ConnectionStrings:Portfolio or DATABASE_URL is required.");
        var connectionString = PostgresConnectionString.Normalize(configured);
        services.AddDbContext<PortfolioDbContext>(options => options.UseNpgsql(connectionString));
        services.AddScoped<IProjectRepository, ProjectRepository>();
        services.AddScoped<ListProjects>();
        return services;
    }
}
