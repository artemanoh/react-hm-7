import { Component } from "react";
import { TasksList, TasksItem, DeleteButton, Text, Container} from "./module.TaskList";

class TaskList extends Component {
  static tasks = [
    { id: 1, numering: "Перше", text: "Винести сміття" },
    { id: 2, numering: "Друге", text: "Купити хліб" },
    { id: 3, numering: "Третє", text: "Пропилососити" },
    { id: 4, numering: "Четверте", text: "Зробити дз" },
    { id: 5, numering: "П'яте", text: "Погуляти" },
  ];

  deleteTask(id,task) {
TaskList.tasks = TaskList.tasks.filter(task => task.id !== id);
this.forceUpdate();
  }

  render() {
    return (
      <Container>
      <TasksList>
        {TaskList.tasks.map((task) => (
          <TasksItem>
<Text>{task.numering} завдання</Text>
            <Text>{task.text}</Text>
            <DeleteButton onClick={() => this.deleteTask(task.id)}>Видалити завдання</DeleteButton>
          </TasksItem>
        ))}
      </TasksList>
      </Container>
    );
  }
}

export default TaskList;
