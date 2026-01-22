function EducationalBackground({ elementary, elementaryYear, juniorHigh, juniorHighYear, seniorHigh, seniorHighYear, college, collegeYear }) {
  return (
    <div>
        <h1>EDUCATIONAL BACKGROUND</h1>
        <h2>ELEMENTARY</h2>
        <h2>{elementary}</h2>
        <h2>YEAR: {elementaryYear}</h2>
        <h2>JUNIOR HIGH SCHOOL</h2>
        <h2>{juniorHigh}</h2>
        <h2>YEAR: {juniorHighYear}</h2>
        <h2>SENIOR HIGH SCHOOL</h2>
        <h2>{seniorHigh}</h2>
        <h2>YEAR: {seniorHighYear}</h2>
        <h2>COLLEGE</h2>
        <h2>{college}</h2>
        <h2>YEAR: {collegeYear}</h2>
    </div>
  );
}
export default EducationalBackground;