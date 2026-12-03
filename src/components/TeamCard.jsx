function TeamCard({ member }) {
  return (
    <div className="team-card text-center">

      <img src={member.image} alt={member.name} />

      <h3>{member.name}</h3>

      <span className="section-eyebrow">{member.role}</span>

      <p>{member.description}</p>

    </div>
  );
}

export default TeamCard;