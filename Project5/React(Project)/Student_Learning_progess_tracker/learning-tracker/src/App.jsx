import { useState } from 'react';
import './App.css';

import Heading from './Components/Heading';
import StudentInfo from './Components/StudentInfo';
import TopicList from './Components/TopicList';
import AddTopic from './Components/AddTopic';

function App() {
  const [topics, setTopics] = useState([
    { name: "Machine Learning", status: "Pending" },
    { name: "Deep Learning", status: "Pending" },
    { name: "NLP", status: "Pending" },
  ]);

  const [newTopic, setNewTopic] = useState("");

  const addTopic = () => {
    if (newTopic !== "") {
      setTopics([
        ...topics,
        { name: newTopic, status: "Pending" }
      ]);
      setNewTopic("");
    }
  };

  const toggleStatus = (index) => {
    const updatedTopics = [...topics];

    updatedTopics[index].status =
      updatedTopics[index].status === "Pending"
        ? "Completed"
        : "Pending";

    setTopics(updatedTopics);
  };

  const completedCount = topics.filter(
    (topic) => topic.status === "Completed"
  ).length;

  return (
    <div className="container">

      <Heading />

      <StudentInfo
        name="Rakhi"
        branch="AIML"
        year="Third Year"
      />

      <TopicList
        topics={topics}
        toggleStatus={toggleStatus}
      />

      <h3>Total Topics: {topics.length}</h3>

      <h3>Completed Topics: {completedCount}</h3>

      <AddTopic
        newTopic={newTopic}
        setNewTopic={setNewTopic}
        addTopic={addTopic}
      />

    </div>
  );
}

export default App;