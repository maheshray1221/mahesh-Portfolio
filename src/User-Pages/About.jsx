const focusAreas = [
  { icon: "ri-database-2-line", label: "SQL & Data Cleaning" },
  { icon: "ri-bar-chart-box-line", label: "Dashboards & MIS Reports" },
  { icon: "ri-line-chart-line", label: "Analysis with Python" },
];

const stats = [
  { value: "5", suffix: "mo", label: "Analyst internship" },
  { value: "50K", suffix: "+", label: "Records cleaned" },
  { value: "6", suffix: "+ hrs", label: "Saved per week" },
];

export default function About() {
  return (
    <section id="about" className="bg-[#121f28]">
      <div className="flex flex-col lg:flex-row min-h-[41vw] pb-12 lg:pb-0">
        {/* Left: focus areas */}
        <div className="flex order-2 mt-15 lg:order-1 lg:w-[50%] lg:mt-[6vw] lg:ml-[5vw] lg:h-[70%]">
          <div className="ml-1 lg:ml-0 relative hidden md:flex flex-col items-center gap-1.5">
            <div className="w-1 h-14 lg:h-30 bg-[#fb715e]"></div>
            <div className="w-2 h-2 lg:w-4 lg:h-4 bg-[#fb715e] rounded-full"></div>
            <div className="w-1 h-14 lg:h-27 bg-[#fb715e]"></div>
            <div className="w-2 h-2 lg:w-4 lg:h-4 bg-[#fb715e] rounded-full"></div>
            <div className="w-1 h-14 lg:h-30 bg-[#fb715e]"></div>
          </div>

          <div className="hidden md:flex flex-col justify-around ml-4 lg:ml-5 text-[#f5faff]">
            {focusAreas.map(({ icon, label }) => (
              <div key={label} className="flex gap-3 lg:gap-7 items-center">
                <i className={`${icon} text-3xl lg:text-7xl`} aria-hidden="true"></i>
                <p className="text-[1.8rem] lg:text-3xl">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: intro + stats */}
        <div className="w-full order-1 px-5 lg:px-0 lg:order-2 lg:w-[50%] lg:mt-[7vw]">
          <div className="text-center lg:text-left">
            <h1 className="text-[2.1rem] font-semibold lg:text-7xl text-[#fcffff]">
              About me
            </h1>
          </div>

          <div className="text-center mt-6 text-[1.3rem] lg:text-left lg:w-[90%] lg:text-2xl lg:mt-12 text-[#b1bac2] space-y-4">
            <p>
              Hi, I'm Mahesh Ray, a data analyst from Uttarakhand, India. I
              finished my BCA in 2026 and spent five months as a data analyst
              intern at The Boring Education, where I built Power BI and
              Tableau dashboards for revenue, conversion and retention.
            </p>
            <p>
              I work mostly in SQL, Excel, Python and Power BI. I'm looking for
              my first full-time role in data analysis or MIS reporting.
            </p>
          </div>

          <div className="hidden md:flex lg:justify-between lg:w-[82%] lg:mt-10 gap-10">
            {stats.map(({ value, suffix, label }) => (
              <div key={label}>
                <h2 className="text-5xl text-[#f7fcfa]">
                  {value} <span className="text-5xl text-[#ff7160]">{suffix}</span>
                </h2>
                <p className="text-[#b1bac2] text-2xl">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
