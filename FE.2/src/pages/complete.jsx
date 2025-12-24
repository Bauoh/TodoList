import Dashboard from "../components/dashboard";
import CardComplete from "../components/cardComplete";

const Complete = ({ onAddTask, isCardOpen, onCardOpen, isFormAdd }) => {
  return (
    <div>
      <Dashboard onAddTask={onAddTask} />
      <div className="flex justify-center flex-col w-4/5 absolute top-1/8 -left-1">
        <CardComplete
          isOpen={isCardOpen}
          onCardOpen={onCardOpen}
          isFormAdd={isFormAdd}
        />
      </div>
    </div>
  );
};

export default Complete;
