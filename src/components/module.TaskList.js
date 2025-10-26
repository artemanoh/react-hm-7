import styled from 'styled-components';

export const TasksList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 20px;
  padding: 20px;
  list-style: none;
  border-radius: 10px;
   @media (max-width: 1120px) {
    max-width: 800px;
  }
`;

export const TasksItem = styled.li`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  background-color: #f2ff0087;
  border-radius: 20px;
  width: 200px;
  height: 150px
`;

export const DeleteButton = styled.button`
  padding: 6px 12px;
  border: none;
  border-radius: 10px;
  background-color: #d02b19ff;
  transition: background-color 0.2s;
  color: #fff;
  &:hover {
    background-color: #fc1d04ff;
  }
`;


  export const Text = styled.p`
  margin-bottom: 10px;
`;

export const Container = styled.div`
  padding: 0 20px;
  margin: 0 auto;

  @media screen and (min-width: 768px) {
    max-width: 768px;
  }

  @media screen and (min-width: 1200px) {
    max-width: 1200px;
  }
`;