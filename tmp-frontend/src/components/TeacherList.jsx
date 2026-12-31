import TeacherCard from "./TeacherCard.jsx";
import { teachers } from "../data/teachers.js";

function TeacherList() {
  return (
    <section id="enseignants">
      <h2>Enseignants</h2>
      <ul className="cards">
        {teachers.map((teacher) => (
          <TeacherCard key={teacher.id} teacher={teacher} />
        ))}
      </ul>
    </section>
  );
}

export default TeacherList;
