import React from "react";
import UseStateHook from "./usestatehook/UseStateHook"
import StateWithProps from "./usestatehook/statewithprops/StateWithProps";
import UseRefHook from "./userefhook/UseRefHookHome";
import UseRefHookHome from "./userefhook/UseRefHookHome";
import UseRefHookTask1 from "./userefhook/userefhookTask/UseRefHookTask1";
import UseEffectHookHome from "./useeffecthook/UseEffectHookHome";
import UseEffectTask1 from "./useeffecthook/tasks/UseEffectTask1";
import UseMemoHook from "./usememohook/UseMemoHook";
import UseCallBackHook from "./usecallbackhook/UseCallBackHook";

const HooksHome = () => {
    return(
        <div>
            {/* <UseStateHook/> */}
            {/* <UseStateTask1/> */}
            {/* <StateWithProps/> */}
            {/* <UseStateTask3/> */}
            {/* <UseRefHookHome/> */}
            {/* <UseRefHookTask1/> */}
            {/* <UseEffectHookHome/> */}
            {/* <UseEffectTask1/> */}
            {/* <UseMemoHook/> */}
            <UseCallBackHook/>
            
        </div>
    )
}

export default HooksHome