import { Router, Request, Response } from "express";

export const notasRoutes = Router();

notasRoutes.get("/", (req: Request, res: Response) => {
  const flash = req.session.flash;

  req.session.flash = null;

  res.render("index", { flash });
});

notasRoutes.post("/entrar", (req: Request, res: Response) => {
  const nome = req.body.nome;

  if (!nome) {
    req.session.flash = "Nome é obrigatório!";
    return res.redirect("/");
  }

  req.session.aluno = nome;
  req.session.notas = [];
  req.session.flash = "Bem-vindo!";

  res.redirect("/boletim");
});

notasRoutes.get("/boletim", (req: Request, res: Response) => {
  if (!req.session.aluno) {
    req.session.flash = "Faça login!";
    return res.redirect("/");
  }

  const aluno = req.session.aluno;
  const notas = req.session.notas || [];

  const media =
    notas.length > 0
      ? notas.reduce((soma, nota) => soma + nota, 0) / notas.length
      : 0;

  let situacao = "Reprovado";

  if (media >= 7) {
    situacao = "Aprovado";
  } else if (media >= 5) {
    situacao = "Recuperação";
  }

  const flash = req.session.flash;
  req.session.flash = null;

  res.render("boletim", {
    aluno,
    notas,
    media,
    situacao,
    flash,
  });
});

notasRoutes.post("/nota", (req: Request, res: Response) => {
  const nota = Number(req.body.nota);

  if (nota < 0 || nota > 10) {
    req.session.flash = "Nota deve ser entre 0 e 10";
    return res.redirect("/boletim");
  }

  req.session.notas = req.session.notas || [];
  req.session.notas.push(nota);

  req.session.flash = `Nota ${nota} adicionada!`;

  res.redirect("/boletim");
});

notasRoutes.post("/limpar", (req: Request, res: Response) => {
  req.session.notas = [];

  req.session.flash = "Notas zeradas!";

  res.redirect("/boletim");
});

notasRoutes.get("/sair", (req: Request, res: Response) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
});