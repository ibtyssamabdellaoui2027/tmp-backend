function TeacherCard({ teacher }) {
  return (
    <li className="card">
      <h3>
        {teacher.prenom} {teacher.nom}
      </h3>
      <p>{teacher.email}</p>
      <p>Bureau : {teacher.bureau ?? "Non défini"}</p>
    </li>
  );
}

export default TeacherCard;
