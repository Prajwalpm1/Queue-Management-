
const QueueDisplay = ({ queue, onupdateStatus, onRemove }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case "wating":
        return "#ff9800";

      case "serving":
        return "#4caf50";

      case "completed":
        return "#2196f3";

      default:
        return "#888888";
    }
  };

  return (
    <div className="w-3/4 min-h-80 h-fit rounded-2xl py-7 px-10 bg-[#2d2d2d]">
      <h2 className="text-4xl font-semibold">Current Queue</h2>

      {queue.length === 0 ? (
        <p className="empty-queue mt-3">No Customer Data</p>
      ) : (
        <div className="queue-list mt-3 flex flex-col  gap-4">
          {queue.map((customer) => (
           <div className="customer-info flex justify-between items-center  gap-0.5 rounded-xl p-4 bg-[#1a1a1a]">
             <div className="flex flex-col"
              key={customer.id}
            
            >
              <h3 className="text-[18px]">{customer.name}</h3>
              <p className="text-[#888888]">{customer.service}</p>
              <span
                className="status"
                style={{ color: getStatusColor(customer.status) }}
              >
                {customer.status}
              </span>
              </div>
            <div className="action flex gap-3">
                {customer.status === "wating" && (
                  <button className="px-5 py-2 rounded bg-[#4caf50]" onClick={()=> onupdateStatus(customer.id , "serving")}>
                    Serve
                  </button>
                )}
                 {customer.status === "serving" && (
                  <button className="px-5 py-2 rounded bg-[#646cff]" onClick={()=> onupdateStatus(customer.id , "completed")}>
                    Serving
                  </button>
                )}

                <button  className="px-5 py-2 rounded bg-[#f44336]" onClick={()=>onRemove(customer.id)}>Remove</button>
            </div>
           </div>
            
          ))}
        </div>
      )}
    </div>
  );
};

export default QueueDisplay;
