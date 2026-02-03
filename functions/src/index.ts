import * as logger from "firebase-functions/logger";
import { onMessagePublished } from "firebase-functions/v2/pubsub";
import {
  BillingNotificationData,
  _maybeDisableBilling,
} from "./billing";
import { initializeApp } from "firebase-admin/app";

initializeApp();

exports.handleBillingAlert = onMessagePublished(
  "projects/audigo-ac4c7/topics/billing",
  async (event) => {
    logger.debug("handleBillingAlert");
    const eventData: BillingNotificationData = event.data.message.json;
    logger.debug(`eventData: ${JSON.stringify(eventData)}`);

    const budgetExceeded = eventData.costAmount >= eventData.budgetAmount;

    if (budgetExceeded) {
      _maybeDisableBilling();
    } 
  }
);