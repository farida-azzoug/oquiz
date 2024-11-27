BEGIN;

-- Insertion des utilisateurs
INSERT INTO "app_user" ("email", "name", "firstname", "password") VALUES
('jean.dupont@example.com', 'Dupont', 'Jean', 'motdepasse123'),
('marie.durand@example.com', 'Durand', 'Marie', 'securise456'),
('paul.martin@example.com', 'Martin', 'Paul', 'azerty789');

-- Insertion des tags
INSERT INTO tag ("name") VALUES
('Programmation'),
('Science'),
('Mathématiques'),
('Histoire'),
('Art');

-- Insertion des niveaux de difficulté
INSERT INTO difficulty ("name") VALUES
('Facile'),
('Moyen'),
('Difficile');

-- Insertion des quizz
INSERT INTO quiz ("name", "description", "id_app_user") VALUES
('Bases de Python', 'Testez vos connaissances sur les bases de Python.', 1),
('Histoire du Monde', 'Quiz sur les événements historiques mondiaux.', 2),
('Algèbre', 'Exercez-vous sur des problèmes d’algèbre.', 3);

-- Insertion des questions
INSERT INTO question ("name", "description", "id_quiz", "id_difficulty") VALUES
('Qu’est-ce que Python ?', 'Expliquez l’objectif de Python comme langage de programmation.', 1, 1),
('Qui a découvert l’Amérique ?', 'Identifiez l’explorateur crédité pour la découverte de l’Amérique.', 2, 2),
('Résolvez x + 5 = 10', 'Trouvez la valeur de x.', 3, 1);

-- Insertion des réponses
INSERT INTO answer ("name", "is_correct", "id_question") VALUES
('Un langage de programmation', true, 1),
('Une ancienne civilisation', false, 1),
('Christophe Colomb', true, 2),
('Neil Armstrong', false, 2),
('x = 5', true, 3),
('x = 10', false, 3);

-- Liaison entre les quizz et les tags
INSERT INTO quiz_tag ("id_quiz", "id_tag") VALUES
(1, 1), -- Bases de Python est associé à Programmation
(2, 4), -- Histoire du Monde est associé à Histoire
(3, 3); -- Algèbre est associé à Mathématiques

COMMIT;
