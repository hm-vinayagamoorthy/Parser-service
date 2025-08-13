import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { parse } from 'json2csv';
import { shuffleArray } from '../utils/array-utils';
@Injectable()
export class AssignmentService {
  createAssignments(employees: any[], previousYear: any[] = []) {
  const maxAttempts = 100;
  let attempt = 0;

  while (attempt < maxAttempts) {
    attempt++;
    const result = [];
    const availableChildren = shuffleArray([...employees]); // use util function

    // Shuffle to avoid deterministic failures
    
    let isValid = true;

    for (const emp of employees) {
      let childIndex: number;

      if (previousYear.length > 0) {
        const prevChild = previousYear.find(
          (p) => p.Employee_EmailID === emp.Employee_EmailID
        )?.Secret_Child_EmailID;

        childIndex = availableChildren.findIndex(
          (c) =>
            c.Employee_EmailID !== emp.Employee_EmailID &&
            c.Employee_EmailID !== prevChild
        );
      } else {
        childIndex = availableChildren.findIndex(
          (c) => c.Employee_EmailID !== emp.Employee_EmailID
        );
      }

      if (childIndex === -1) {
        isValid = false;
        break; // Retry with new shuffle
      }

      const child = availableChildren.splice(childIndex, 1)[0];

      result.push({
        Employee_Name: emp.Employee_Name,
        Employee_EmailID: emp.Employee_EmailID,
        Secret_Child_Name: child.Employee_Name,
        Secret_Child_EmailID: child.Employee_EmailID,
      });
    }

    if (isValid) {
      const csvContent = parse(result);
      const outputDir = path.join(process.cwd(), 'output');
      if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

      const outputPath = path.join(outputDir, 'secret_santa_result.csv');
      fs.writeFileSync(outputPath, csvContent);

      return { message: 'Assignments created', filePath: outputPath,csvContent:result };
    }
  }

  throw new Error('Unable to create valid assignments after several attempts');
}
}
