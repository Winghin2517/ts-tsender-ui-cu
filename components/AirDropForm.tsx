"use client"
import { Input } from "./ui/InputField";
import { useState, useMemo } from "react";
import { chainsToTSender, tsenderAbi, erc20Abi } from "@/src/constants";
import { useChainId, useConfig, useAccount, useWriteContract } from "wagmi";
import { readContract, waitForTransactionReceipt } from "@wagmi/core"
import { calculateTotal } from "@/src/util/calculateTotal/calculateTotal";
import { config } from "process";

export default function AirdropForm() {
    const [tokenAddress, setTokenAddress] = useState("");
    const [recipients, setRecipients] = useState("");
    const [amounts, setAmounts] = useState("");
    const chainId = useChainId();
    const config = useConfig();
    const account = useAccount();
    const total: number = useMemo(() => calculateTotal(amounts), [amounts]);
    const { data: hash, isPending, writeContractAsync } = useWriteContract();

    async function handleSubmit() {
        const tSenderAddress = chainsToTSender[chainId]["tsender"]
        console.log("tSenderAddress", tSenderAddress);
        console.log(chainId);
        const approvedAmount = await getApprovedAmount(tSenderAddress);
        console.log("approvedAmount", approvedAmount);
        if (approvedAmount < total) {
            const approvalHash = await writeContractAsync({
                abi: erc20Abi,
                address: tokenAddress as `0x${string}`,
                functionName: "approve",
                args: [tSenderAddress as `0x${string}`, BigInt(total)],
            });
            const approvalReceipt = await waitForTransactionReceipt(config, {
                hash: approvalHash
            })
            console.log("Approval confirmed", approvalReceipt);
            await writeContractAsync({
                abi: tsenderAbi,
                address: tSenderAddress as `0x${string}`,
                functionName: "airdropERC20",
                args: [
                    tokenAddress,
                    // Comma or new line separated
                    recipients.split(/[,\n]+/).map(addr => addr.trim()).filter(addr => addr !== ''),
                    amounts.split(/[,\n]+/).map(amt => amt.trim()).filter(amt => amt !== ''),
                    BigInt(total),
                ],
            },)
        } else {
            await writeContractAsync({
                abi: tsenderAbi,
                address: tSenderAddress as `0x${string}`,
                functionName: "airdropERC20",
                args: [
                    tokenAddress,
                    // Comma or new line separated
                    recipients.split(/[,\n]+/).map(addr => addr.trim()).filter(addr => addr !== ''),
                    amounts.split(/[,\n]+/).map(amt => amt.trim()).filter(amt => amt !== ''),
                    BigInt(total),
                ],
            },)
        }

    }

    async function getApprovedAmount(tsenderAddress: string | null): Promise<number> {
        if (!tsenderAddress) {
            alert("Noaddress found");
            return 0;
        }
        const response = await readContract(config, {
            address: tokenAddress as `0x${string}`,
            abi: erc20Abi,
            functionName: "allowance",
            args: [account.address, tsenderAddress as `0x${string}`]
        });

        return response as number;
    }

    return (
        <div>
            <Input
                label="Wallet Address"
                placeholder="0x"
                value={tokenAddress}
                onChange={e => setTokenAddress(e)}
            //large={true} // Makes it a textarea
            />
            <Input
                label="Recipients"
                placeholder="0x123122, 0x113239, 0x21312"
                value={recipients}
                onChange={e => setRecipients(e)}
                large={true} // Makes it a textarea
            />
            <Input
                label="Amounts"
                placeholder="100, 200, 300"
                value={amounts}
                onChange={e => setAmounts(e)}
                large={true} // Makes it a textarea
            />
            <button
                onClick={handleSubmit}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 ease-in-out active:scale-95 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Submit Airdrop
            </button>
        </div>
    )
}
