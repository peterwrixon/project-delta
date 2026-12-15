# Let's whip through a handful of fiscal terms

Consider this public finances without the Economics A-level syllabus—the shortest version the author (more statistician than economist) could condense things down to without bending the actual definitions.

## Where "fiscal" sits on the map

To keep national bookkeeping consistent across borders, international statistical bodies—the **UN, IMF, World Bank, OECD, and Eurostat**, alongside the UK's **Office for National Statistics (ONS)**—sort every person and organisation in the country into five domestic sectors (plus the **Rest of the World**): **Households**, **Charities and Non-Profits**, **Everyday Businesses**, **Banks and Financial Firms**, and **Government**.

Most economic activity happens *between* households, businesses, charities, and overseas trading partners—wages, groceries, mortgages, exports. Economists group that entire system under **macroeconomics** (the wider economy).

**Fiscal** simply comes from the Latin *fiscus*—**the public purse**. Whenever money or financial obligations move **into** or **out of the Public Sector** (Government plus publicly owned service bodies), statisticians and economists label those specific flows **fiscal**: what the public purse collects (taxes, fees, borrowing) and what it spends or invests (public services, grants, pensions, buildings, and debt interest). It is a neutral bookkeeping boundary, not a warning siren—even if evening news bulletins mostly dust it off when a budget is tight.

```mermaid
flowchart TB
    %% Styling
    classDef publicBox fill:#eef4fa,stroke:#1b4f72,stroke-width:2.5px,color:#0f2c42
    classDef publicNode fill:#1b4f72,stroke:#0f2c42,stroke-width:1.5px,color:#ffffff
    classDef privateNode fill:#f8f9fa,stroke:#6c757d,stroke-width:1.5px,color:#212529
    classDef worldNode fill:#fff8e6,stroke:#b7791f,stroke-width:1.5px,color:#4a3208

    subgraph PUB["THE PUBLIC SECTOR — 'Fiscal' simply means flows in and out of this box"]
        direction LR
        GOV["<b>General Government</b><br/>Whitehall, NHS, state schools,<br/>local councils and welfare"]:::publicNode
        PUBCORP["<b>Publicly Owned Services</b><br/>Public trusts, Network Rail,<br/>and public housing bodies"]:::publicNode
    end
    class PUB publicBox

    HH["<b>Households</b><br/>People, families and sole traders"]:::privateNode
    NPISH["<b>Charities and Non-Profits</b><br/>Charities, unions and most universities"]:::privateNode
    BIZ["<b>Private Businesses</b><br/>Shops, builders, manufacturers"]:::privateNode
    FIN["<b>Private Banks and Pensions</b><br/>High-street banks, funds and insurers"]:::privateNode
    ROW["<b>Rest of the World</b><br/>Overseas buyers, sellers and lenders"]:::worldNode

    %% Fiscal Flows (Solid, Bold)
    HH <== "Taxes and NICs IN<br/>Services, grants and pensions OUT" ==> PUB
    BIZ <== "Corporation tax and fees IN<br/>Contracts and investment OUT" ==> PUB
    PUB == "Grants and teaching funds OUT" ==> NPISH
    FIN <== "Gov bonds / borrowing IN<br/>Debt interest OUT" ==> PUB
    ROW <== "Overseas bond buyers IN<br/>Debt interest and aid OUT" ==> PUB

    %% Everyday Wider Economy Flows (Dashed, Muted)
    HH -.- |"Wages, shopping and rent"| BIZ
    HH -.- |"Savings, mortgages and pensions"| FIN
    HH -.- |"Donations and fees"| NPISH
    BIZ -.- |"Imports, exports and investment"| ROW

    %% Link colours (0-4 = Fiscal teal; 5-8 = Muted grey wider economy)
    linkStyle 0,1,2,3,4 stroke:#0e6251,stroke-width:2.5px,color:#0e6251
    linkStyle 5,6,7,8 stroke:#95a5a6,stroke-width:1.5px,stroke-dasharray:4 4,color:#5d6d7e
```

*Statistical sector note (`SNA` / `ESA 2010`): General Government (`S.13`) and Public Non-Financial Corporations (`S.11001`) form the core public-service fiscal boundary shown above, alongside Households (`S.14`), Charities and Non-Profits / NPISH (`S.15`), Private Businesses (`S.11` ex-public), Private Financial Corporations (`S.12` ex-public), and Rest of the World (`S.2`). The Bank of England (`S.121`) also sits inside the wider UK Public Sector boundary, though its monetary operations are stripped out of headline fiscal measures.*

## Quick-Reference Decoder

| Term | Plain Meaning | The Catch in News Coverage |
| :--- | :--- | :--- |
| **Fiscal** | Anything involving **the public purse**—what the Public Sector collects and spends. | Almost exclusively paired in headlines with alarmist nouns like *"cliff"*, *"drag"*, or *"black hole"*, turning a neutral bookkeeping label into a warning siren. |
| **Macroeconomics** | Zooming out to look at **the whole country's economy at once** (jobs, prices, total output) rather than one household or firm. | Often used as shorthand for remote, abstract forces—yet it is just the sum of millions of everyday wages, bills, and business trades. |
| **Fiscal vs. Monetary Policy** | **Fiscal** = Parliament and HM Treasury setting taxes and spending. **Monetary** = the Bank of England setting interest rates. | Both hit household budgets, so short broadcast clips frequently blur them together even though two separate institutions control them. |
| **Accruals vs. Cash** | **Accruals** logs a bill when it is earned or owed; **Cash** logs the day money actually leaves the bank. | National accounts use accruals so governments cannot look artificially richer just by delaying paying invoices until April, which occasionally creates headlines where "cash" and "headline borrowing" diverge. |
| **Deficit (`PSNB`)** | The **annual gap** when the Public Sector spends more in a single year than it collects in taxes and fees—which also widens automatically during economic downturns. | Routinely conflated with total *Debt*, triggering a "maxed-out household credit card" reflex even when the borrowing finances long-term, self-paying assets. |
| **National Debt (`PSND`)** | The **running total** of past borrowing still owed by the Public Sector, net of liquid cash reserves, accumulated over decades. | Quoted in raw trillions without context—usually only meaningful alongside the size of the economy (`% of GDP`) and the physical assets built with it. |
| **Current vs. Capital Spending** | **Current** = day-to-day running costs (staff pay, grants, heating). **Capital** = long-lasting assets (hospitals, railways, student halls), tracked separately under UK rules as the Current Budget (`PSCBD`) vs. Net Investment (`PSNI`). | News coverage often lumps both into a single "spending rise", even though households naturally split monthly groceries from a 50-year building mortgage. |
| **Net Financial Liabilities (`PSNFL`) vs. Net Worth (`PSNW`)** | **`PSNFL`** counts public debt minus financial assets (like loans), **ignoring physical buildings**. **`PSNW`** counts the buildings too. | Under `PSNFL`, borrowing £100 million to build £100 million of self-paying student halls shows up purely as extra debt on paper—making productive public assets look like pure liability in headlines. |
| **Expected Subsidy / Write-Off (`DfE RAB` & `ONS D.99`)** | Two closely related official measures (`DfE`'s `RAB` and `ONS`'s `D.99`) of the share of student loans the government **plans from Day 1** never to collect back because of 9% income-linked protection. | Frequently reported as *"bad debt"* or *"defaults"*, when it is actually a deliberate public co-funding design built into the repayment formula from the start. |
| **Real Terms (Constant Prices)** | Adjusting past or future pounds for **inflation** so £100 in 2030 buys the same basket of goods as £100 today. | Without this adjustment, ordinary inflation makes almost every budget look like a "record cash high" even when real buying power has been quietly eroded. |

## How this connects to Project DELTA

Every Project DELTA Research Paper (`RP-1` to `RP-4`), Policy Paper (`PP-X`), and Institutional Brief (`PB-X`) is reconciled against these exact ONS, HM Treasury, and OBR accounting definitions—and all underlying code and verification tables are published openly so any reader can check the arithmetic without having to take a headline on trust.