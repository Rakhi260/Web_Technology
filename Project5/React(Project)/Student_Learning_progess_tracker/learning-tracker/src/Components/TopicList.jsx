function TopicList(props) {
  return (
    <>
      <h2>Learning Topics</h2>

      <ul>
        {props.topics.map((topic, index) => (
          <li key={index}>
            {topic.name} — {topic.status}

            <button onClick={() => props.toggleStatus(index)}>
              {topic.status === "Pending"
                ? "Mark Complete"
                : "Mark Pending"}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default TopicList;