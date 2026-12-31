import TeacherList from "../components/TeacherList.jsx";
import { teachers } from "../data/teachers.js";

function Dashboard() {
  const offices = new Set(teachers.map((teacher) => teacher.bureau).filter(Boolean));

  return (
    <main>
      <section id="resume">
        <h2>Résumé</h2>
        <p>
          {teachers.length} enseignants dans {offices.size} bureaux
        </p>
      </section>
      <TeacherList />
    </main>
  );
}

export default Dashboard;
