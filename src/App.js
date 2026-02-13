import React, { useState } from "react";

// Base Class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  introduce() {
    return `Hello, my name is ${this.name}.`;
  }
}

// Student Class
class Student extends Person {
  constructor(name, age, major) {
    super(name, age);
    this.major = major;
  }

  introduce() {
    return `Hello, my name is ${this.name} and I'm studying ${this.major}.`;
  }
}

// Teacher Class
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  introduce() {
    return `Hello, my name is ${this.name} and I teach ${this.subject}.`;
  }
}

function App() {
  const [people, setPeople] = useState([
    new Person("Jashandeep Singh", 20),
    new Student("Emma Watson", 20, "Computer Science"),
    new Teacher("Dr. James Wilson", 45, "Mathematics"),
  ]);

  const [type, setType] = useState("Person");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [extra, setExtra] = useState("");

  const addPerson = () => {
    if (!name || !age) return;

    let newPerson;

    if (type === "Student") {
      newPerson = new Student(name, age, extra);
    } else if (type === "Teacher") {
      newPerson = new Teacher(name, age, extra);
    } else {
      newPerson = new Person(name, age);
    }

    setPeople([...people, newPerson]);

    setName("");
    setAge("");
    setExtra("");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-center mb-8">
        Person Class Hierarchy
      </h1>

      {/* Form */}
      <div className="bg-white p-6 rounded-xl shadow-md max-w-2xl mx-auto mb-8 space-y-4">
        <div className="flex gap-4">
          <select
            className="border p-2 rounded w-1/3"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="Person">Person</option>
            <option value="Student">Student</option>
            <option value="Teacher">Teacher</option>
          </select>

          <input
            type="text"
            placeholder="Name"
            className="border p-2 rounded w-1/3"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Age"
            className="border p-2 rounded w-1/3"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>

        {(type === "Student" || type === "Teacher") && (
          <input
            type="text"
            placeholder={type === "Student" ? "Major" : "Subject"}
            className="border p-2 rounded w-full"
            value={extra}
            onChange={(e) => setExtra(e.target.value)}
          />
        )}

        <button
          onClick={addPerson}
          className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
        >
          Add {type}
        </button>
      </div>

      {/* Display Cards */}
      <div className="max-w-2xl mx-auto space-y-6">
        {people.map((person, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md"
          >
            <h2 className="text-2xl font-semibold mb-2">
              {person.name} ({person.constructor.name})
            </h2>

            <p className="text-lg mb-2">
              Age: {person.age}
            </p>

            <p className="italic text-gray-600 mb-3">
              {person.introduce()}
            </p>

            {person instanceof Student && (
              <p className="font-medium">
                Major: {person.major}
              </p>
            )}

            {person instanceof Teacher && (
              <p className="font-medium">
                Teaching: {person.subject}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
