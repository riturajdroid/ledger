import sql from "@/lib/db";
export default async function GET(){
    try{
        const invoices = await sql`SELECT * FROM invoices WHERE amount=666`;
        const response = Response.json(invoices);
        return(response);
    }catch(error){
        return Response.json({error: "Error fetching invoices"}, {status: 500})
    }
}