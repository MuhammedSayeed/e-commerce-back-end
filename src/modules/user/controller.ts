import { catchError } from "../../middleware/catchError"
import { AuthService } from "../../services/AuthService";
import { EmailService } from "../../services/EmailService";
import { TokenService } from "../../services/TokenService";



const SignUp = catchError(async (req, res) => {
    const user = await AuthService.RegisterUser(req.body);

    const userRes = AuthService.createUserResponse(user);

    const token = TokenService.generateAccessToken(userRes);

    res.status(201).json({
        success: true,
        results: {
            user: userRes,
            token
        }
    })

    setImmediate(() => {
        EmailService.sendVerificationEmail(user.id, user.email)
    })

})

const Login = catchError(async (req, res) => {
    const { email, password } = req.body;

    const user = await AuthService.LoginUser(email, password);

    const userRes = AuthService.createUserResponse(user);

    const token = TokenService.generateAccessToken(userRes);

    res.status(200).json({
        success: true,
        results: {
            token,
            user: userRes,
        }
    })
})




export {
    SignUp,
    Login
}