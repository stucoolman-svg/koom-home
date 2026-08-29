export async function GET(request: Request) {
  const url=new URL(request.url); const postal=url.searchParams.get("postal")?.trim()||""; const query=url.searchParams.get("q")?.trim()||""; const country=url.searchParams.get("country")?.toLowerCase()||"be";
  if(postal.length<3 && query.length<4) return Response.json({places:[]});
  const upstream=new URL("https://nominatim.openstreetmap.org/search");
  upstream.searchParams.set("format","jsonv2"); upstream.searchParams.set("addressdetails","1"); upstream.searchParams.set("limit","6"); if(postal)upstream.searchParams.set("postalcode",postal);else upstream.searchParams.set("q",query);upstream.searchParams.set("countrycodes",country);
  const response=await fetch(upstream,{headers:{"Accept":"application/json","User-Agent":"KoomHome checkout address assistant"}});
  if(!response.ok) return Response.json({places:[]});
  const rows=await response.json() as {display_name:string;address?:{city?:string;town?:string;village?:string;postcode?:string;road?:string;house_number?:string}}[];
  return Response.json({places:rows.map(row=>({label:row.display_name,city:row.address?.city||row.address?.town||row.address?.village||"",postal:row.address?.postcode||postal,address:[row.address?.road,row.address?.house_number].filter(Boolean).join(" ")}))});
}
