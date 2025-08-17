-- Création des utilisateurs
CREATE TABLE app_user (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  firstname TEXT NOT NULL,
  password TEXT NOT NULL
);

-- Création des tags
CREATE TABLE tag (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL
);

-- Création des niveaux de difficulté
CREATE TABLE difficulty (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL
);

-- Création des quizz
CREATE TABLE quiz (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  id_app_user INTEGER REFERENCES app_user(id) ON DELETE CASCADE
);

-- Création des questions
CREATE TABLE question (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  id_quiz INTEGER REFERENCES quiz(id) ON DELETE CASCADE,
  id_difficulty INTEGER REFERENCES difficulty(id)
);

-- Création des réponses
CREATE TABLE answer (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  is_correct BOOLEAN DEFAULT false,
  id_question INTEGER REFERENCES question(id) ON DELETE CASCADE
);

-- Table de liaison quiz <-> tag
CREATE TABLE quiz_tag (
  id SERIAL PRIMARY KEY,
  id_quiz INTEGER REFERENCES quiz(id) ON DELETE CASCADE,
  id_tag INTEGER REFERENCES tag(id)
);