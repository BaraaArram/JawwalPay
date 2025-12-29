import { NextResponse } from "next/server";
import { wallets, suggestions } from "@/lib/data";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newWallet = {
      ...body,
      id: body.userId,
      date: new Date().toISOString().split('T')[0],
      status: "Active",
    };
    wallets.push(newWallet);

    // Update suggestions with new unique values
    if (body.city && !suggestions.cities.includes(body.city)) suggestions.cities.push(body.city);
    if (body.region && !suggestions.regions.includes(body.region)) suggestions.regions.push(body.region);
    if (body.placeOfIssue && !suggestions.placesOfIssue.includes(body.placeOfIssue)) suggestions.placesOfIssue.push(body.placeOfIssue);
    if (body.placeOfBirthEn && !suggestions.placesOfBirth.includes(body.placeOfBirthEn)) suggestions.placesOfBirth.push(body.placeOfBirthEn);
    if (body.residence && !suggestions.residences.includes(body.residence)) suggestions.residences.push(body.residence);
    
    if (body.firstNameAr && !suggestions.firstNamesAr.includes(body.firstNameAr)) suggestions.firstNamesAr.push(body.firstNameAr);
    if (body.secondNameAr && !suggestions.secondNamesAr.includes(body.secondNameAr)) suggestions.secondNamesAr.push(body.secondNameAr);
    if (body.thirdNameAr && !suggestions.thirdNamesAr.includes(body.thirdNameAr)) suggestions.thirdNamesAr.push(body.thirdNameAr);
    if (body.lastNameAr && !suggestions.lastNamesAr.includes(body.lastNameAr)) suggestions.lastNamesAr.push(body.lastNameAr);
    if (body.motherNameAr && !suggestions.motherNamesAr.includes(body.motherNameAr)) suggestions.motherNamesAr.push(body.motherNameAr);

    if (body.firstNameEn && !suggestions.firstNamesEn.includes(body.firstNameEn)) suggestions.firstNamesEn.push(body.firstNameEn);
    if (body.secondNameEn && !suggestions.secondNamesEn.includes(body.secondNameEn)) suggestions.secondNamesEn.push(body.secondNameEn);
    if (body.thirdNameEn && !suggestions.thirdNamesEn.includes(body.thirdNameEn)) suggestions.thirdNamesEn.push(body.thirdNameEn);
    if (body.lastNameEn && !suggestions.lastNamesEn.includes(body.lastNameEn)) suggestions.lastNamesEn.push(body.lastNameEn);
    
    if (body.permanentAddress && !suggestions.permanentAddresses.includes(body.permanentAddress)) suggestions.permanentAddresses.push(body.permanentAddress);

    return NextResponse.json({ message: "Wallet registered successfully", wallet: newWallet }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: "Error registering wallet" }, { status: 500 });
  }
}