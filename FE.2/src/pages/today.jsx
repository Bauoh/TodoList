import CardToday from "../components/cardToday";
import Dashboard from "../components/dashboard";

const Today = ({ onAddTask, isCardOpen, isFormAdd }) => {
  return (
    <div>
      <Dashboard onAddTask={onAddTask} />
      <div className="flex justify-center flex-col w-4/5 absolute top-1/8 -left-1">
        <CardToday
          isOpen={isCardOpen}
          isFormAdd={isFormAdd}
        />
      </div>
    </div>
  );
};

export default Today;
