import PromoteUser from "./PromoteUser";
const UserCard = ({ name, role, users, SetUsers }) => {
  const handlePromote = () => {
    <PromoteUser name={name} role={role} />;
    SetUsers({ ...users, role: "Senior " + role });
  };

  return (
    <>
      <h2>{name}</h2>
      <h3>{role}</h3>
      <button onClick={handlePromote}>Promote</button>
    </>
  );
};

export default UserCard;
