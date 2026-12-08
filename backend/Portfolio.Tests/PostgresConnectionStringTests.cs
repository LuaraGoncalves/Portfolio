using Npgsql;
using Portfolio.Infrastructure.Persistence;
using Xunit;

namespace Portfolio.Tests;

public sealed class PostgresConnectionStringTests
{
    [Fact]
    public void Normalize_ConvertsHostedDatabaseUrl()
    {
        var result = new NpgsqlConnectionStringBuilder(PostgresConnectionString.Normalize(
            "postgresql://portfolio_owner:s3cr%40t@ep-cool-sky-123.us-east-2.aws.neon.tech/portfolio?sslmode=require"));

        Assert.Equal("ep-cool-sky-123.us-east-2.aws.neon.tech", result.Host);
        Assert.Equal(5432, result.Port);
        Assert.Equal("portfolio", result.Database);
        Assert.Equal("portfolio_owner", result.Username);
        Assert.Equal("s3cr@t", result.Password);
        Assert.Equal(SslMode.Require, result.SslMode);
    }

    [Fact]
    public void Normalize_KeepsNpgsqlFormat()
    {
        const string value = "Host=database;Port=5432;Database=portfolio;Username=portfolio;Password=x";
        Assert.Equal(value, PostgresConnectionString.Normalize(value));
    }
}
