// Component - interface comum para folhas e compostos
class Component {
  constructor(name) {
    this.name = name;
  }

  showDetails(indent = "") {
    throw new Error("Método showDetails deve ser implementado");
  }

  add(component) {
    throw new Error("Operação não suportada");
  }

  remove(component) {
    throw new Error("Operação não suportada");
  }
}

class Task extends Component {
  constructor(name) {
    super(name);
  }

  showDetails(indent = "") {
    console.log(`${indent}Tarefa: ${this.name}`);
  }
}

class Project extends Component {
  constructor(name) {
    super(name);
    this.children = [];
  }

  add(component) {
    this.children.push(component);
  }

  remove(component) {
    const index = this.children.indexOf(component);
    if (index > -1) {
      this.children.splice(index, 1);
    }
  }

  showDetails(indent = "") {
    console.log(`${indent}Projeto: ${this.name}`);
    this.children.forEach((child) => {
      child.showDetails(indent + "  ");
    });
  }
}

console.log("=== Composite Pattern Demo ===\n");

const t1 = new Task("Escrever documentação");
const t2 = new Task("Fazer testes");
const t3 = new Task("Code review");
const t4 = new Task("Deploy em staging");
const t5 = new Task("Deploy em produção");

const dev = new Project("Desenvolvimento");
dev.add(t1);
dev.add(t2);

const qa = new Project("Quality Assurance");
qa.add(t3);

const deployment = new Project("Deployment");
deployment.add(t4);
deployment.add(t5);

const mainProject = new Project("Lançamento v1.0");
mainProject.add(dev);
mainProject.add(qa);
mainProject.add(deployment);
mainProject.add(new Task("Retrospectiva"));

console.log("Estrutura completa do projeto:");
mainProject.showDetails();
