
import portfolio from '../../config/portfolio.json';
export const dynamic = 'force-dynamic';
export async function GET(){ return Response.json(portfolio); }
