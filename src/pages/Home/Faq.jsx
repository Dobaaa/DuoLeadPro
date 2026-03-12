export default function Faq() {
  return (
    <div className="py-4 ">
      <div className="max-w-screen-md mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between">
        <div className="text-center">
          <p className="mt-4 text-sm leading-7 text-gray-500 font-regular">
            F.A.Q
          </p>
          <h3 className="text-3xl sm:text-4xl leading-normal font-extrabold tracking-tight text-[var(--text)]">
            Frequently Asked{" "}
            <span className="text-[var(--btn)]">Questions</span>
          </h3>
        </div>

        <div className="mt-20">
          <ul>
            {[1, 2, 3].map((i) => (
              <li key={i} className="text-left mb-10">
                <div className="flex flex-row items-start mb-5">
                  <div className="hidden sm:flex items-center justify-center p-3 mr-3 rounded-full bg-[var(--btn)] text-white border-4 border-white text-xl font-semibold">
                    {/* يمكنك وضع SVG هنا */}
                    <svg
                      width="30"
                      height="30"
                      fill="white"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17 9A5 5 0 0 0 7 9a1 1 0 0 0 2 0 3 3 0 1 1 3 3 1 1 0 0 0-1 1v2a1 1 0 0 0 2 0v-1.1A5 5 0 0 0 17 9z"></path>
                      <circle cx="12" cy="19" r="1"></circle>
                    </svg>
                  </div>
                  <div className="bg-gray-100 p-5 px-10 w-full flex items-center">
                    <h4 className="text-md leading-6 font-medium text-gray-900">
                      What could possibly be your first question?
                    </h4>
                  </div>
                </div>

                <div className="flex flex-row items-start">
                  <div className="bg-indigo-100 p-5 px-10 w-full flex items-center">
                    <p className="text-gray-700 text-sm">
                      Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                      Maiores impedit perferendis suscipit eaque, iste dolor
                      cupiditate blanditiis ratione. Lorem ipsum, dolor sit amet
                      consectetur adipisicing elit.
                    </p>
                  </div>
                  <div className="hidden sm:flex items-center justify-center p-3 ml-3 rounded-full bg-[var(--btn)] text-white border-4 border-white text-xl font-semibold">
                    {/* SVG صغير هنا */}
                    <svg
                      width="25"
                      height="25"
                      fill="white"
                      viewBox="0 0 295.238 295.238"
                    >
                      {/* Path هنا */}
                    </svg>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
