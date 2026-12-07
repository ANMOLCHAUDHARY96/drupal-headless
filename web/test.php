<?php

public function testFunction(array $number) {
    $seen = [];
    $duplicates = [];

    foreach($number as $num){
      if(isset($seen[$num])){
        $duplicates[$num]= $num;
      }
      else{
        $seen[$num] = true;
      }
    }
    array_values($duplicates);
}

public function reversestring(string $str){
$tring ='';
foreach($i=strlen($str)-1; $i>0; $i--;) {
  $string. = $str[$i];
}
}

//create a program of palindrome number.
function isPalindrome($number) {
    $originalNumber = $number;
    $reversedNumber = 0;

    while ($number > 0) {
        $digit = $number % 10;
        $reversedNumber = ($reversedNumber * 10) + $digit;
        $number = (int)($number / 10);
    }
    return $originalNumber === $reversedNumber;
}

//write a program to remove duplicates values from array without using array unique.

function removeDuplicates(array $arr) {
    $result = [];
    foreach ($arr as $value) {
        if (!in_array($value, $result)) {
            $result[] = $value;
        }
    }
    return $result;
}
