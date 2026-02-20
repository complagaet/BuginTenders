import { useDictionary } from "@/src/contexts/DictionaryContext";
import Text from "@/src/ui/Text";
import { lora } from "@/src/app/fonts";
import BTUnderlayContainer from "@/src/ui/BTUnderlayContainer";
import Button from "@/src/ui/Button";

export function AuthScreen() {
    const { t } = useDictionary();
    
    return (
        <div className={`h-full w-full flex items-center justify-center flex-col gap-4 max-w-[350px]`}>
            <Text as={`h1`} className={`${lora.className}`}>
                {t(`text.welcome`)}
            </Text>

            <Text as={`p`} className={`text-center`}>{t(`text.registerOrLogin`)}</Text>


            <div className={`flex w-full max-w-[250px] flex-col gap-4`}>
                <div className={`w-full flex flex-col gap-1`}>
                    <Text as={`p`}>login</Text>
                    <BTUnderlayContainer className="w-full min-h-10 rounded-[10px] bg-white border">
                        <input
                            className={`
                                h-full w-full pl-2
                                text-[16px] leading-[18px] text-black
                                focus:outline-none focus:ring-0 focus:border-none
                            `}
                            placeholder="login"
                        />
                    </BTUnderlayContainer>
                </div>
                
                <div className={`w-full flex flex-col gap-1`}>
                    <Text as={`p`}>password</Text>
                    <BTUnderlayContainer className="w-full min-h-10 rounded-[10px] bg-white border">
                        <input
                            className={`
                                h-full w-full pl-2
                                text-[16px] leading-[18px] text-black
                                focus:outline-none focus:ring-0 focus:border-none
                            `}
                            placeholder="password"
                        />
                    </BTUnderlayContainer>
                </div>

                <div className={`w-full flex gap-2.5`}>
                    <Button className={`w-full`}>
                        login
                    </Button>
                </div>
            </div>
        </div>
    )
}