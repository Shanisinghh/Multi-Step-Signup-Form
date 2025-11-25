import { useState } from "react";

const Signup = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [show, setShow] = useState(false);

  // Validate inputs based on current step
  function validate() {
    let err = {};
    // Step 1 validation
    if (step === 1) {
      if (!form.fullName.trim()) err.fullName = "Full name required";

      if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) err.email = "Invalid email";

      if (!/^\d{10}$/.test(form.phone)) err.phone = "Phone must be 10 digits";
    }

    // Step 2 validation
    if (step === 2) {
      if (!form.username.trim()) err.username = "Username required";

      if (!form.password || form.password.length < 6)
        err.password = "Min 6 characters";

      if (form.password !== form.confirmPassword)
        err.confirmPassword = "Passwords do not match";
    }

    setErrors(err);
    console.log(Object.keys(err).length === 0);
    return Object.keys(err).length === 0;
  }

  // Proceed to next step
  function next() {
    if (validate()) {
      setStep(step + 1);
    }
  }

  // Go back to previous step
  function back() {
    setStep(step - 1);
  }

  // Handle final submission
  function handleSubmit() {
    if (validate()) {
      setSuccess(true);
    }
  }

  const inputClass =
    "w-full border p-2 my-2 rounded-md focus:ring focus:ring-blue-200 outline-none";

  if (success)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <h1 className="text-3xl font-bold text-center mb-4 text-green-600">
          Signup Successful
        </h1>
        <p className="text-center text-gray-600">
          Your account has been created.
        </p>
      </div>
    );

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white shadow-xl rounded-lg p-8 w-full max-w-md">
        <h2 className="text-xl font-bold mb-1">Signup Form</h2>
        <p className="text-sm text-gray-500 mb-4">Step {step} of 3</p>

        {/* Step 1 */}
        {step === 1 && (
          <div className="">
            <input
              placeholder="Full Name"
              className={inputClass}
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />
            <p className="text-red-500 text-sm">{errors.fullName}</p>

            <input
              placeholder="Email Address"
              className={inputClass}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <p className="text-red-500 text-sm">{errors.email}</p>

            <input
              placeholder="Phone Number"
              className={inputClass}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <p className="text-red-500 text-sm">{errors.phone}</p>

            <button
              onClick={next}
              className="btn bg-blue-600 cursor-pointer hover:bg-blue-700 text-white w-full py-2 mt-2 rounded-md"
            >
              Next
            </button>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="">
            <input
              placeholder="Username"
              className={inputClass}
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
            <p className="text-red-500 text-sm">{errors.username}</p>

            <div className="relative">
              <input
                type={show ? "text" : "password"}
                placeholder="Password"
                className={inputClass}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              <button
                type="button"
                className="absolute right-2 top-5 cursor-pointer text-xs text-blue-500"
                onClick={() => setShow(!show)}
              >
                {show ? "Hide" : "Show"}
              </button>
            </div>
            <p className="text-red-500 text-sm">{errors.password}</p>

            <input
              type="password"
              placeholder="Confirm Password"
              className={inputClass}
              value={form.confirmPassword}
              onChange={(e) =>
                setForm({ ...form, confirmPassword: e.target.value })
              }
            />
            <p className="text-red-500 text-sm">{errors.confirmPassword}</p>

            <div className="flex mt-2 justify-between">
              <button
                onClick={back}
                className="bg-gray-300 hover:bg-gray-400 cursor-pointer px-4 py-2 rounded-md"
              >
                Back
              </button>
              <button
                onClick={next}
                className="bg-blue-600 hover:bg-blue-700 cursor-pointer text-white px-4 py-2 rounded-md"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="">
            <p>
              <b>Name:</b> {form.fullName}
            </p>
            <p>
              <b>Email:</b> {form.email}
            </p>
            <p>
              <b>Phone:</b> {form.phone}
            </p>
            <p>
              <b>Username:</b> {form.username}
            </p>

            <div className="flex justify-between mt-4">
              <button
                onClick={back}
                className="bg-gray-300 hover:bg-gray-400 cursor-pointer px-4 py-2 rounded-md"
              >
                Edit
              </button>
              <button
                onClick={handleSubmit}
                className="bg-green-600 hover:bg-green-700 cursor-pointer text-white px-4 py-2 rounded-md"
              >
                Submit
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Signup;
