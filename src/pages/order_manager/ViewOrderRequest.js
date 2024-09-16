import OImage from "components/reusable/OImage";
import React from "react";
import { useLocation } from "react-router-dom";
import helpers from "utils/helpers";

const ViewOrderRequest = () => {
  const location = useLocation();
  const item = location.state;
  console.log("item", item);

  return (
    <div className="relative p-6 flex-auto">
      <div className="">
        <div className="">
          <div className="mb-5 grid grid-cols-4 gap-7 border-b border-b-slate-200 pb-5 ">
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-4 py-2 h-full bg-[#92929212]">
              <div className="p-6 py-2 px-2 text-left flex justify-between">
                <h3 className="font-semibold tracking-tight text-[17px] mb-1">Customer name:</h3>
                <div className="text-md text-muted-foreground">{item?.item?.customerName}</div>
              </div>
            </div>
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-4 py-2 h-full bg-[#92929212]">
              <div className="p-6 py-2 px-2 text-left flex justify-between">
                <h3 className="font-semibold tracking-tight text-[17px] mb-1">Customer email ID:</h3>
                <div className="text-md text-muted-foreground flex">
                  <p>{item?.item?.customerEmail}</p>
                </div>
              </div>
            </div>
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-4 py-2 h-full bg-[#92929212]">
              <div className="p-6 py-2 px-2 text-left flex justify-between">
                <h3 className="font-semibold tracking-tight text-[17px] mb-1">Customer ID:</h3>
                <div className="text-md text-muted-foreground">{item?.item?.customerId}</div>
              </div>
            </div>
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-4 py-2 h-full bg-[#92929212]">
              <div className="p-6 py-2 px-2 text-left flex justify-between">
                <h3 className="font-semibold tracking-tight text-[17px] mb-1">Product name:</h3>
                <div className="text-md text-muted-foreground">{item?.item?.productName}</div>
              </div>
            </div>
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-4 py-2 h-full bg-[#92929212]">
              <div className="p-6 py-2 px-2 text-left flex justify-between">
                <h3 className="font-semibold tracking-tight text-[17px] mb-1">Product category:</h3>
                <div className="text-md text-muted-foreground">{item?.item?.productCategory}</div>
              </div>
            </div>

            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-4 py-2 h-full bg-[#92929212]">
              <div className="p-6 py-2 px-2 text-left flex justify-between">
                <h3 className="font-semibold tracking-tight text-[17px] mb-1">Product sub-category:</h3>
                <div className="text-md text-muted-foreground">{item?.item?.productSubCategory}</div>
              </div>
            </div>

            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-4 py-2 h-full bg-[#92929212]">
              <div className="p-6 py-2 px-2 text-left flex justify-between">
                <h3 className="font-semibold tracking-tight text-[17px] mb-1">Total product price:</h3>
                <div className="text-md text-muted-foreground">{item?.item?.totalProductPrice}</div>
              </div>
            </div>

            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-4 py-2 h-full bg-[#92929212]">
              <div className="p-6 py-2 px-2 text-left flex justify-between">
                <h3 className="font-semibold tracking-tight text-[17px] mb-1">Discount (if any):</h3>
                <div className="text-md text-muted-foreground">{helpers.orOperator(item?.item?.discount, "N/A")}</div>
              </div>
            </div>
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-4 py-2 h-full bg-[#92929212]">
              <div className="p-6 py-2 px-2 text-left flex justify-between">
                <h3 className="font-semibold tracking-tight text-[17px] mb-1">VAT:</h3>
                <div className="text-md text-muted-foreground">{helpers.orOperator(item?.item?.vat, "N/A")}</div>
              </div>
            </div>
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-4 py-2 h-full bg-[#92929212]">
              <div className="p-6 py-2 px-2 text-left flex justify-between">
                <h3 className="font-semibold tracking-tight text-[17px] mb-1">Quantity:</h3>
                <div className="text-md text-muted-foreground">{helpers.orOperator(item?.item?.quantity, "N/A")}</div>
              </div>
            </div>
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-4 py-2 h-full bg-[#92929212]">
              <div className="p-6 py-2 px-2 text-left flex justify-between">
                <h3 className="font-semibold tracking-tight text-[17px] mb-1">Ordered date:</h3>
                <div className="text-md text-muted-foreground">{helpers.getDateAndTime(item?.item?.orderedDate)}</div>
              </div>
            </div>
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-4 py-2 h-full bg-[#92929212]">
              <div className="p-6 py-2 px-2 text-left flex justify-between">
                <h3 className="font-semibold tracking-tight text-[17px] mb-1">Supplier name:</h3>
                <div className="text-md text-muted-foreground">{item?.item?.supplierName}</div>
              </div>
            </div>

            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-4 py-2 h-full bg-[#92929212]">
              <div className="p-6 py-2 px-2 text-left flex justify-between">
                <h3 className="font-semibold tracking-tight text-[17px] mb-1">Estimated delivery date:</h3>
                <div className="text-md text-muted-foreground">{helpers.getDateAndTime(item?.item?.estimatedDeliveryDate)}</div>
              </div>
            </div>
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-4 py-2 h-full bg-[#92929212]">
              <div className="p-6 py-2 px-2 text-left flex justify-between">
                <h3 className="font-semibold tracking-tight text-[17px] mb-1">Product picture:</h3>
                <div className="text-md text-muted-foreground flex">
                  <img src={item?.item?.productPicture || "/images/user.png"} className="h-20 w-20 rounded-full" alt="category" />
                </div>
              </div>
            </div>
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-4 py-2 h-full bg-[#92929212]">
              <div className="p-6 py-2 px-2 text-left flex justify-between">
                <h3 className="font-semibold tracking-tight text-[17px] mb-1">Customer picture:</h3>
                <div className="text-md text-muted-foreground flex">
                  <img src={item?.item?.customerPicture || "/images/user.png"} className="h-20 w-20 rounded-full" alt="category" />
                </div>
              </div>
            </div>

            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-4 py-2 h-full bg-[#92929212]">
              <div className="p-6 py-2 px-2 text-left flex justify-between">
                <h3 className="font-semibold tracking-tight text-[17px] mb-1">Drop off location:</h3>
                <div className="text-md text-muted-foreground">{item?.item?.dropOffLocation}</div>
              </div>
            </div>
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-4 py-2 h-full bg-[#92929212]">
              <div className="p-6 py-2 px-2 text-left flex justify-between">
                <h3 className="font-semibold tracking-tight text-[17px] mb-1">Supplier email ID:</h3>
                <div className="text-md text-muted-foreground">{item?.item?.supplierEmail}</div>
              </div>
            </div>
          </div>
          <div className="grid gap-7">
            <div className="flex flex-row">
              <div className="relative flex-1">
                <h2 className="text-xl font-bold mb-4">Track progress:</h2>
                <div className="ml-8  relative">
                  {item?.item?.trackProgress?.map((progress, index) => (
                    <div key={index} className={`py-2 relative after:content-[''] after:h-[40px] after:w-[2px]   after:absolute after:left-[7px] after:top-[20px] last:after:hidden ${progress.status ? "after:bg-green-500" : "after:bg-gray-300"}`}>
                      <div className="flex relative items-center z-10" key={progress.key}>
                        <div className={`${progress.status ? "bg-green-500" : "bg-gray-300"} rounded-full w-4 h-4`}></div>

                        <p className={`font-bold ml-4 capitalize ${progress.status ? "text-green-500" : "text-gray-300"}`}>
                          {progress.key.replace(/([A-Z])/g, " $1").trim()}
                          {progress.status && progress.createdAt && <>, {helpers.getDateAndTime(progress.createdAt)}</>}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pl-8 flex-1">
                <h2 className="text-xl font-bold mb-4">Assigned Driver:</h2>
                <div className="flex space-x-4">
                  <div className="rounded-lg w-30 h-30 flex items-center justify-center">
                    <img src={item?.item?.driverDetails?.ProfilePicture || "/images/user.png"} className="h-20 w-20 rounded-full" alt="category" />
                  </div>
                  <div>
                    <h3 className="tracking-tight text-[17px]">
                      Driver name: <span className="font-bold">{item?.item?.driverDetails?.name}</span>
                    </h3>
                    <h3 className="tracking-tight text-[17px]">
                      Driver email ID: <span className="font-bold">{item?.item?.driverDetails?.email}</span>
                    </h3>
                    <h3 className="tracking-tight text-[17px]">
                      Driver phone no.: <span className="font-bold">{item?.item?.driverDetails?.mobile}</span>
                    </h3>
                    <h3 className="tracking-tight text-[17px]">
                      Driver pickup location: <span className="font-bold">{item?.item?.driverDetails?.pickUpLocation}</span>
                    </h3>
                    <h3 className="tracking-tight text-[17px]">
                      Vehicle no.: <span className="font-bold">{item?.item?.driverDetails?.vehicleNo}</span>
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewOrderRequest;
