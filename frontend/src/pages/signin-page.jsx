import { useRef, useState } from "react";

import { Button } from "../components/button";

import { Footer } from "../components/card-footer";

import { Input } from "../components/input";

import axios from "axios";

import { useNavigate } from "react-router-dom";

import ToastSuccess from "../components/toast";

export function SigninPage() {
  const emailRef = useRef(null);

  const passwordRef = useRef(null);

  const [toast, setToast] = useState(false);

  const [label, setLabel] = useState("");

  const navigate = useNavigate();

  async function signIn() {
    const email = emailRef.current.value.trim();

    const password = passwordRef.current.value.trim();

    if (!email || !password) {
      setLabel("Please enter both email and password");

      setToast(true);

      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:3000/api/v1/user/signin",

        { email, password },

        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      setLabel(response.data.message);

      setToast(true);

      if (response.status === 202) {
        if (localStorage.getItem("token-paytm")) {
          localStorage.removeItem("token-paytm");
        }

        const token = response.data.token;

        localStorage.setItem("token-paytm", token);

        setTimeout(() => {
          navigate("/dashboard");
        }, 2000); // 2 seconds delay
      }
    } catch (error) {
      console.error(error);

      // show backend error message or generic message

      setLabel(
        error.response?.data?.message || "Login failed. Please try again."
      );

      setToast(true);
    }
  }

  return (
    <div className="bg-zinc-400 w-screen h-screen flex justify-center items-center">
      <div className="bg-zinc-50 w-[23vw] h-auto rounded-lg drop-shadow-md">
        <div className="flex flex-col justify-center px-2">
          <div className="py-5 text-center">
            <span className="font-bold text-3xl pt-5 font-[Poppins]">
              Sign In
            </span>

            <p className="text-zinc-600 my-2">
              Enter Your Credentials to Access Your Account
            </p>
          </div>

          <div className="flex flex-col gap-y-3">
            <Input
              label={"Email"}
              placeholder={"abc@example.com"}
              type={"text"}
              refrence={emailRef}
            />

            <Input
              label={"Password"}
              placeholder={"********"}
              type={"password"}
              refrence={passwordRef}
            />

            {toast && <ToastSuccess label={label} />}
          </div>

          <div className="my-6">
            <Button label={"Login"} onClickfun={signIn} />

            <Footer
              label1={"Don't Have an Account?"}
              label2={"Sign Up"}
              link={"/signup"}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
