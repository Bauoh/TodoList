import CardUpcoming from "../components/cardUpcoming";
import Dashboard from "../components/dashboard";

const Upcoming = ({ onAddTask, isCardOpen, isFormAdd }) => {
  return (
    <div>
      <Dashboard onAddTask={onAddTask} />
      <div className="flex justify-center flex-col w-4/5 absolute top-1/8 -left-1">
        <CardUpcoming isOpen={isCardOpen} isFormAdd={isFormAdd} />
      </div>
    </div>
  );
};

export default Upcoming;
