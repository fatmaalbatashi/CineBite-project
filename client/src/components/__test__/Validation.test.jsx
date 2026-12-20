import {describe,it,expect} from "vitest";
import {render,screen} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {BrowserRouter} from "react-router-dom";
import {Provider} from "react-redux";
import {configureStore} from "@reduxjs/toolkit";

import Login from "../Login";
import Registration from "../Registration";

const store=configureStore({
    reducer:{
        user:(state={
            isLoading:false,
            isError:false,
            isSucess:false,
            user:{},
            message:""
        })=>state
    }
});

describe("CineBite Validation",()=>{

    const renderPage=(page)=>{
        render(
            <Provider store={store}>
                <BrowserRouter>
                    {page}
                </BrowserRouter>
            </Provider>
        )
    }

    it("Email is required",async()=>{

        renderPage(<Login/>);

        const user=userEvent.setup();

        await user.click(
            screen.getByRole("button",{name:"Login"})
        );

        expect(
            await screen.findByText("Email is required")
        ).toBeInTheDocument();
    })

    it("Password length",async()=>{

        renderPage(<Login/>);

        const user=userEvent.setup();

        const pwdInput=screen.getByPlaceholderText("Enter password");

        await user.type(pwdInput,"123");
        await user.tab();

        expect(
            await screen.findByText("Password must be 6 chars")
        ).toBeInTheDocument();
    })

    it("Phone number format",async()=>{

        renderPage(<Registration/>);

        const user=userEvent.setup();

        const phoneInput=screen.getByPlaceholderText(
            "Enter your phone number +968"
        );

        await user.type(phoneInput,"12345678");
        await user.tab();

        expect(
            await screen.findByText("Enter 8 digits starting with 7 or 9")
        ).toBeInTheDocument();
    })

    it("Passwords must match",async()=>{

        renderPage(<Registration/>);

        const user=userEvent.setup();

        await user.type(
            screen.getByPlaceholderText("Enter your password"),
            "Test1234"
        );

        await user.type(
            screen.getByPlaceholderText("Confirm your password"),
            "Test1235"
        );

        await user.tab();

        expect(
            await screen.findByText("passwords must match")
        ).toBeInTheDocument();
    })

})