type Props = {

  title: string;

  value: string | number;

  gradient: string;
};

function StatCard({

  title,
  value,
  gradient,

}: Props) {

  return (

    <div
      className="card text-white border-0 shadow-sm h-100"
      style={{

        background: gradient,

        borderRadius: "18px",
      }}
    >

      <div className="card-body p-4">

        <h6 className="fw-semibold opacity-75">

          {title}

        </h6>

        <h2 className="fw-bold mt-3">

          {value}

        </h2>

      </div>

    </div>
  );
}

export default StatCard;