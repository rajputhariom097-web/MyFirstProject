import axios from "axios";
import { useState } from "react";
import { _apiurluser } from "../../api_urls";

function Login() {
  const [email, setemail] = useState();
  const [password, setpassword] = useState();
  const [output, setoutput] = useState();

  const Loginsubmit = () => {
    const userdetail = { email: email, password: password };

    axios
      .post(_apiurluser + "login", userdetail)
      .then((result) => {
        const obj = result.data;
        setemail("");
        setpassword("");
        setoutput("Login successful");
        //for redirecting user to according to role
        // if(obj.userdetail.role=="admin")
        //     setoutput("welcome admin");
        // else
        //     setoutput("welcome user");
      })
      .catch((error) => {
        console.log("Invalid emailid or password");
        setoutput("Invali   d emailid or password");
      });
  };
  return (
    <>
      <div id="tooplate_main_top"></div>
      <div id="tooplate_main">
        <div class="col_w900 col_w900_last">
          <div class="col_w580 float_l">
            <span style={{ color: "red" }}>{output}</span>
            <div class="con_tit_01">
              <span>login Form</span>
            </div>
            <form>
              <table border="1" align="center">
                <tr>
                  <td>email id</td>
                  <td>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setemail(e.target.value)}
                    />
                  </td>
                </tr>
                <tr>
                  <td>password</td>
                  <td>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setpassword(e.target.value)}
                    />
                  </td>
                </tr>

                <tr>
                  <td colSpan={2} align="center">
                    <button type="button" onClick={Loginsubmit}>
                      login
                    </button>
                  </td>
                </tr>
              </table>
            </form>

            <div class="cleaner"></div>
          </div>
        </div>
        <div class="cleaner"></div>
      </div>
    </>
  );
}
export default Login;
