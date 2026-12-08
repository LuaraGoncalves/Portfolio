/**
 * Anotações de estudo exibidas na seção "Estudos".
 *
 * Para adicionar uma nova anotação, copie um bloco abaixo e altere os campos:
 * - topic:    categoria usada no filtro (ex.: "C#", "Java", "SQL", "Docker")
 * - title:    título curto
 * - note:     o que é importante lembrar, em 1 ou 2 frases
 * - language: nome mostrado acima do código
 * - code:     o código entre crases (`...`); pode ter várias linhas
 * - link:     opcional, um endereço para o material completo (GitHub, artigo…)
 */
export type StudyNote = {
  id?: string;
  source?: "local" | "gist";
  topic: string;
  title: string;
  note: string;
  language: string;
  code: string;
  link?: string | null;
};

export const studies: StudyNote[] = [
  {
    topic: "C#",
    title: "Endpoint com Minimal API",
    note: "No ASP.NET Core dá para criar um endpoint sem controller. Results.Ok e Results.NotFound deixam a resposta HTTP explícita.",
    language: "C#",
    code: `app.MapGet("/api/v1/projects/{id:guid}", async (Guid id, AppDbContext db) =>
{
    var project = await db.Projects.FindAsync(id);
    return project is null ? Results.NotFound() : Results.Ok(project);
});`
  },
  {
    topic: "Java",
    title: "Controller REST no Spring Boot",
    note: "@RestController já devolve JSON. A injeção pelo construtor deixa a classe fácil de testar.",
    language: "Java",
    code: `@RestController
@RequestMapping("/api/v1/projects")
public class ProjectController {
    private final ProjectService service;

    public ProjectController(ProjectService service) {
        this.service = service;
    }

    @GetMapping
    public List<ProjectDto> list() {
        return service.findAll();
    }
}`
  },
  {
    topic: "SQL",
    title: "LEFT JOIN com contagem",
    note: "LEFT JOIN mantém as linhas da tabela da esquerda mesmo sem correspondência. COUNT(coluna) ignora valores nulos.",
    language: "SQL",
    code: `SELECT c.name, COUNT(o.id) AS total_orders
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.name
ORDER BY total_orders DESC;`
  }
];
