function PersonalInformation({ firstName, lastName, middleName, address, birthdate }) {
  return (
    <div>
        <h1>PERSONAL INFORMATION</h1>
        <h2>FIRST NAME</h2>
        <h2>{firstName}</h2>
        <h2>MIDDLE NAME</h2>
        <h2>{middleName}</h2>
        <h2>LAST NAME</h2>
        <h2>{lastName}</h2>
        <h2>ADDRESS</h2>
        <h2>{address}</h2>
        <h2>DATE OF BIRTH</h2>
        <h2>{birthdate}</h2>
    </div>
  );
}
export default PersonalInformation;