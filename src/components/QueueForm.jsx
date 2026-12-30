import { useState } from "react";
import { UserRoundPlus } from "lucide-react";

const QueueForm = ({ onAdd }) => {
  const [name, setName] = useState("");
  const [service, setService] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();   // was: e.prventDefault()();
    if (!name.trim() || !service.trim()) return;
    onAdd({ name, service });
    setName("");
    setService("");
  };

  return (
    <div className="  w-1/3">
      <form
        className="queue-form h-80 w-100 bg-[#2d2d2d] flex flex-col gap-5  rounded-2xl p-7"
        onSubmit={handleSubmit}
      >
        <div className="form-group gap-5 flex flex-col ">
          <h2 className="text-[#2196f3] text-4xl font-semibold">
            Add to Queue
          </h2>
          <input
            className="border rounded h-10 p-4 bg-[#1a1a1a]"
            type="text"
            placeholder="Customer Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="form-group">
          <select
            className=" w-full rounded border  bg-[#1a1a1a] p-3 text-white outline-none transition "
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            <option value="" className="bg-[#2d2d2d] text-gray-400">
              Select Service
            </option>
            <option value="consultation" className="bg-[#2d2d2d] text-white">
              Consultation
            </option>
            <option value="payment" className="bg-[#2d2d2d] text-white">
              Payment
            </option>
            <option value="service" className="bg-[#2d2d2d] text-white">
              Service
            </option>
          </select>
        </div>
        <button className="px-8 py-3 bg-[#2196f3] flex items-center justify-center gap-4 rounded text-xl" type="submit">
         
          <UserRoundPlus /> Add Customer
        </button>
      </form>
    </div>
  );
};

export default QueueForm;
