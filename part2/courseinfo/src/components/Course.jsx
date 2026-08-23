const Part = (props) => {
  return (
    <>
      <p>
        {props.part.name} {props.part.exercises}
      </p>
    </>
  );
};

const Header = (props) => {
  return <h1>{props.course.name}</h1>;
};

const Content = (props) => {
  return (
    <>
      {props.course.parts.map((part) => (
        <Part key={part.id} part={part}></Part>
      ))}
    </>
  );
};

const Total = (props) => {
  return (
    <>
      <p>
        <strong>
          total of{" "}
          {props.course.parts.reduce(
            (accumulator, element) => accumulator + element.exercises,0
          )}{" "}
          exercises
        </strong>
      </p>
    </>
  );
};

const Course = ({ course }) => {
  return (
    <>
      <Header course={course}></Header>
      <Content course={course}></Content>
      <Total course={course}></Total>
    </>
  );
};

export default Course