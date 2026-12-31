// Séance 16 : création de la base "tmp" et de ses trois collections
// Lancement : mongosh mongo/seed.mongodb.js
const tmp = db.getSiblingDB("tmp");

tmp.teachers.deleteMany({});
tmp.subjects.deleteMany({});
tmp.messages.deleteMany({});

const noms = [
  ["Dupont", "Jean", "B105"], ["Martin", "Claire", "B204"], ["Bernard", "Lucas", "B105"],
  ["Durand", "Marie", "A203"], ["Moreau", "Sophie", "C011"], ["Laurent", "Thomas", "A203"],
  ["Simon", "Camille", "B105"], ["Michel", "Antoine", "C011"], ["Lefebvre", "Emma", "B204"],
  ["Garcia", "Hugo", "A203"], ["Roux", "Alice", "B105"], ["Fournier", "Paul", "C011"],
  ["Girard", "Julie", "A203"], ["Bonnet", "Nicolas", "B204"], ["Lambert", "Laura", "B105"],
  ["Fontaine", "Victor", "C011"], ["Rousseau", "Chloe", "A203"], ["Vincent", "Maxime", "B204"],
  ["Muller", "Sarah", "B105"], ["Faure", "Louis", "C011"],
];

const now = new Date();
const dates = { createdAt: now, updatedAt: now };

const teachers = tmp.teachers.insertMany(
  noms.map(([nom, prenom, bureau]) => ({
    nom,
    prenom,
    email: `${prenom.toLowerCase()}.${nom.toLowerCase()}@tmp.fr`,
    bureau,
    ...dates,
  }))
).insertedIds;

tmp.subjects.insertMany([
  { code: "JS101", title: "JavaScript", hours: 30, teacherId: teachers[0], ...dates },
  { code: "NODE1", title: "Node.js", hours: 24, teacherId: teachers[0], ...dates },
  { code: "REACT", title: "React", hours: 24, teacherId: teachers[1], ...dates },
  { code: "SQL01", title: "Bases de données SQL", hours: 20, teacherId: teachers[2], ...dates },
  { code: "MONGO", title: "MongoDB", hours: 12, teacherId: teachers[3], ...dates },
]);

tmp.messages.insertMany([
  { title: "Maintenance prévue", content: "Serveur indisponible samedi matin.", ...dates },
  { title: "Réunion pédagogique", content: "Réunion à 14h en salle B105.", ...dates },
  { title: "Nouvelle procédure", content: "Les notes se saisissent en ligne.", ...dates },
]);

// Bonus : un document peut contenir des champs que les autres n'ont pas
tmp.teachers.updateOne(
  { _id: teachers[0] },
  { $set: { competences: ["JavaScript", "React", "Node.js"] } }
);

// Exemples de recherches
print("Enseignants :", tmp.teachers.countDocuments());
print("Bureau B105 :", tmp.teachers.countDocuments({ bureau: "B105" }));
print("Matières de plus de 20 h :", tmp.subjects.countDocuments({ hours: { $gt: 20 } }));
